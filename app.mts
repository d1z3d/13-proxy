import type { IDummyProduct } from "./IDummyProduct.mjs";
import { RequestProxy } from "./RequestProxy.mjs";

const proxy: RequestProxy<IDummyProduct> = new RequestProxy();
const response: IDummyProduct = await proxy.call(3);

console.log(response);
