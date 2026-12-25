import type { StaticImageData } from "next/image";
import cullinosImage from "@/public/work/cullinos.webp";
import jerzyfyImage from "@/public/work/jerzyfy.webp";
import yatharthaImage from "@/public/work/yathartha-foods.webp";

export type WorkItem = {
  id: string;
  name: string;
  url: string;
  domain: string;
  description: string;
  image: StaticImageData;
  imageAlt: string;
};

export const work: WorkItem[] = [
  {
    id: "cullinos",
    name: "Cullinos",
    url: "https://cullinos.com",
    domain: "cullinos.com",
    description:
      "Our own product: billing, kitchen screens, waiter and guest ordering, and stock for restaurants. Plans start at ₹499 a month, excluding GST.",
    image: cullinosImage,
    imageAlt: "The home page of cullinos.com, with the billing screen beside the headline",
  },
  {
    id: "jerzyfy",
    name: "Jerzyfy",
    url: "https://www.jerzyfy.in/",
    domain: "jerzyfy.in",
    description:
      "A football jersey store with custom and wholesale orders, run from one admin panel.",
    image: jerzyfyImage,
    imageAlt: "The home page of jerzyfy.in, showing a player in a football jersey",
  },
  {
    id: "yathartha-foods",
    name: "Yathartha Foods",
    url: "https://yatharthafoods.in/",
    domain: "yatharthafoods.in",
    description:
      "A frozen food maker’s catalogue, with recipe and stock software behind it.",
    image: yatharthaImage,
    imageAlt: "The product catalogue on yatharthafoods.in, showing three packs of nuggets",
  },
];
