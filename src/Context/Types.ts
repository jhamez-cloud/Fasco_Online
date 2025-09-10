export type ProductDetails = {
    id: string | null;
    name: string;
    image: string; // always a string (fallback is already provided)
    prevPrice: number | undefined;
    price: number;
    quantity: number;
    colors: (string | undefined)[]; // allow undefined in array
    color1?: string;
    color2?: string;
};

export type OrderDetails ={
    id: string | null;
    name: string | null;
    image: string;
    price: number | undefined;
    color: string | null;
    quantity: number;
    size:string | null;
}