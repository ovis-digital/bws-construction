export interface Review {
  name: string;
  rating: number;
  text: string;
  source: "Google" | "Facebook" | "Yelp";
}

export const reviews: Review[] = [
  {
    name: "Dan B.",
    rating: 5,
    text: "Super nice guys and very professional. Top quality materials used. I would highly recommend BW's Construction for any roofing or construction project.",
    source: "Google",
  },
  {
    name: "Tim J.",
    rating: 5,
    text: "Quality work and very responsive. Had a leak repaired quickly and correctly. BW's Construction is our go-to contractor for roofing work in the Troy area.",
    source: "Google",
  },
  {
    name: "Nick B.",
    rating: 5,
    text: "BW's has a drive for precision and customer satisfaction. Their attention to detail on our roofing project was outstanding. Highly recommend them to anyone in the area.",
    source: "Google",
  },
];
