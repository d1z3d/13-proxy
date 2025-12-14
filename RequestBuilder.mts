type MethodType = "POST" | "GET";

export class RequestBuilder<Response> {
    private url: string = "";
    private method: MethodType = "GET";
    private headers: Record<string, string> = {};
    private body: string | null = null;

    withUrl(value: string): RequestBuilder<Response> {
        this.url = value;
        return this;
    }
    withMethod(value: MethodType): RequestBuilder<Response> {
        this.method = value;
        return this;
    }
    withHeader(key: string, value: string): RequestBuilder<Response> {
        this.headers[key] = value;
        return this;
    }
    withBody(value: string): RequestBuilder<Response> {
        this.body = value;
        return this;
    }
    async exec(): Promise<Response> {
        if (!this.url) {
            throw new Error("URL пустой");
        }
        if (!this.method) {
            throw new Error("Не указан метод запроса");
        }
        const res = await fetch(this.url, {
            method: this.method,
            headers: this.headers,
            body: this.body,
        });
        if (!res.ok) {
            throw new Error("Запрос завершился с ошибкой");
        }
        return (await res.json().then((res) => res)) as Response;
    }
}
