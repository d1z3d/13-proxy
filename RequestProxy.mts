import { RequestBuilder } from "./RequestBuilder.mjs";


export class RequestProxy<Response> {
    private requestBuilder: RequestBuilder<Response> = new RequestBuilder();
    constructor() {

    }
    async call(id: number): Promise<Response> {
        if (id > 10) {
            throw new Error('ID не может быть больше 10');
        }
        return this.requestBuilder
            .withUrl(`https://dummyjson.com/user/${id.toString()}`)
            .withMethod("GET")
            .exec();
    }
}

