import React, { useRef } from "react";
import ProductImageUploader, { ProductImageUploaderRef } from "../Components/ProductImageUploader/ProductImageUploader";

export default function TestUploadPage() {
  const uploaderRef = useRef<ProductImageUploaderRef>(null);
  const fakeProduct = { id: 1, name: "Notebook Gamer" };

  return (
    <div className="container mt-4">
      <h3>Teste de Upload de Imagem</h3>

      <div className="mb-3">
        <button className="btn btn-success me-2" onClick={() => uploaderRef.current?.enabled()}>
          Habilitar Upload
        </button>
        <button className="btn btn-danger" onClick={() => uploaderRef.current?.disabled()}>
          Desabilitar Upload
        </button>
      </div>

      <ProductImageUploader ref={uploaderRef} productModel={fakeProduct} />
    </div>
  );
}
