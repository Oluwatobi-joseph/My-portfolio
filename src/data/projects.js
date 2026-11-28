import faseLogo from "../assets/fase-creatives.png";
import kilishiImage from "../assets/cheese-balls-kilishi.jpeg";
import jollofImage from "../assets/cheese-balls-jollof.jpeg";

export const projects = [
  {
    number: "01",
    title: "FASE Creatives",
    category: "Brand identity · Creative studio",
    description:
      "A bold visual identity for a creative studio built around expressive typography, confident colour and a clear point of view. The electric blue palette gives the brand an unmistakable presence.",
    image: faseLogo,
    className: "fase-project",
    tags: ["Brand identity", "Visual direction", "Canva"],
  },
  {
    number: "02",
    title: "Cheese Balls — Spicy Kilishi",
    category: "Packaging design · Food & beverage",
    description:
      "A vibrant product-packaging concept that brings a familiar snack to life with a strong red palette, clear product naming and appetising visual cues. Designed to stand out on a busy shelf.",
    image: kilishiImage,
    className: "product-project",
    tags: ["Packaging", "Product design", "Canva"],
  },
  {
    number: "03",
    title: "Cheese Balls — Smokey Party Jollof",
    category: "Packaging design · Food & beverage",
    description:
      "A second flavour direction in the Cheese Balls range. The warm orange and deep brown tones communicate a richer, smoky flavour while keeping the product family recognisable.",
    image: jollofImage,
    className: "product-project",
    tags: ["Packaging", "Art direction", "Canva"],
  },
];
export const navItems = [
  { label: "Home", href: "#home", number: "01" },
  { label: "About", href: "#about", number: "02" },
  { label: "Work", href: "#work", number: "03" },
  { label: "Education", href: "#education", number: "04" },
  { label: "Contact", href: "#contact", number: "05" },
];
