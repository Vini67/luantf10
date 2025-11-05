import React, {
  useState,
  useRef,
  useImperativeHandle,
  forwardRef,
  ChangeEvent
} from "react";

interface ProductModel {
  id: number;
  name: string;
}

export interface ProductImageUploaderRef {
  enabled: () => void;
  disabled: () => void;
}

interface Props {
  productModel: ProductModel;
}

const ProductImageUploader = forwardRef<ProductImageUploaderRef, Props>(
  ({ productModel }, ref) => {
    const [isEnabled, setIsEnabled] = useState(true);
    const [isLoading, setIsLoading] = useState(false);
    const [message, setMessage] = useState<string | null>(null);
    const fileInputRef = useRef<HTMLInputElement | null>(null);

    // Expondo métodos controláveis pelo pai
    useImperativeHandle(ref, () => ({
      enabled() {
        setIsEnabled(true);
        setMessage(null);
      },
      disabled() {
        setIsEnabled(false);
        setMessage("Upload desabilitado");
      },
    }));

    const handleFileChange = async (e: ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (!file || !isEnabled) return;

      setIsLoading(true);
      setMessage(null);

      try {
        const formData = new FormData();
        formData.append("image", file);

        const response = await fetch(
          `http://localhost:8080/api/products/${productModel.id}/image`,
          {
            method: "POST",
            body: formData,
          }
        );

        if (!response.ok) {
          throw new Error(`Erro ao enviar imagem: ${response.statusText}`);
        }

        setMessage("✅ Upload realizado com sucesso!");
      } catch (error: any) {
        console.error(error);
        setMessage("❌ Falha no upload da imagem.");
      } finally {
        setIsLoading(false);
        if (fileInputRef.current) fileInputRef.current.value = "";
      }
    };

    return (
      <div className="card p-3 shadow-sm">
        <h5 className="card-title">Upload de Imagem do Produto</h5>

        <div className="mb-3">
          <input
            type="file"
            ref={fileInputRef}
            className="form-control"
            disabled={!isEnabled || isLoading}
            onChange={handleFileChange}
          />
        </div>

        {isLoading && (
          <div className="alert alert-info" role="alert">
            ⏳ Enviando imagem...
          </div>
        )}

        {message && (
          <div
            className={`alert ${
              message.includes("sucesso")
                ? "alert-success"
                : "alert-danger"
            }`}
            role="alert"
          >
            {message}
          </div>
        )}

        {!isEnabled && (
          <div className="alert alert-warning" role="alert">
            🚫 O upload está desabilitado.
          </div>
        )}
      </div>
    );
  }
);

export default ProductImageUploader;
