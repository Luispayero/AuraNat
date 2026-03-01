export interface Product {
    id: string;
    name: string;
    description: string;
    price: number;
    imageColor: string;
    image: string; // Real generated image
    ingredients: string[];
}

export const products: Product[] = [
    {
        id: "p_1",
        name: "Lavanda y Romero",
        description: "Relajante y estimulante. Ideal para después de un largo día, ayudando a calmar la mente y revitalizar la piel con sus aceites esenciales puros.",
        price: 12.00,
        imageColor: "sage-bg",
        image: "/images/lavanda.png",
        ingredients: ["Aceite de Oliva Virgen Extra", "Aceite de Coco", "Manteca de Karité", "Aceite Esencial de Lavanda", "Romero Triturado"]
    },
    {
        id: "p_2",
        name: "Arcilla Roja y Geranio",
        description: "Purificante y equilibrante. La arcilla roja limpia profundamente los poros mientras el geranio aporta propiedades tonificantes para un rostro luminoso.",
        price: 10.50,
        imageColor: "clay-bg",
        image: "/images/arcilla.png",
        ingredients: ["Aceite de Oliva", "Aceite de Almendras", "Arcilla Roja Francesa", "Aceite Esencial de Geranio", "Vitamina E"]
    },
    {
        id: "p_3",
        name: "Avena y Miel Orgánica",
        description: "Suave y nutritivo. Perfecto para pieles sensibles o secas. La avena exfolia suavemente mientras la miel cruda hidrata en profundidad.",
        price: 11.00,
        imageColor: "oat-bg",
        image: "/images/avena.png",
        ingredients: ["Aceite de Oliva", "Aceite de Coco", "Avena Coloidal", "Miel Cruda Orgánica", "Leche de Almendras"]
    },
    {
        id: "p_4",
        name: "Carbón Activado y Árbol de Té",
        description: "Detox intenso. Diseñado para combatir impurezas y pieles con tendencia acneica. Absorbe toxinas y purifica gracias al carbón activado.",
        price: 13.00,
        imageColor: "slate-bg",
        image: "/images/carbon.png",
        ingredients: ["Aceite de Oliva", "Aceite de Neem", "Carbón Activado", "Aceite Esencial de Árbol de Té", "Arcilla Bentonita"]
    }
];
