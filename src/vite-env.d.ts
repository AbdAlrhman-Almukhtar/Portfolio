/// <reference types="vite/client" />

declare module "*.pdf" {
  const content: string;
  export default content;
}

declare module "*.JPEG" {
  const content: string;
  export default content;
}
