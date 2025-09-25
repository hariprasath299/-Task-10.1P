import TopNav from "./components/TopNav.jsx";
import Hero from "./components/Hero.jsx";
import SectionHeading from "./components/SectionHeading.jsx";
import Trending from "./components/Trending.jsx";
import Newsletter from "./components/Newsletter.jsx";
import SiteFooter from "./components/SiteFooter.jsx";

const articles = [
  {
    id: 1,
    title: "Journey of Machine Learning",
    desc: "Future of AI",
    rating: 5,
    author: "Sam altman",
    
    img: "../image.png",
  },
  {
    id: 2,
    title: "AWS",
    desc: "Cloud Computing",
    rating: 4,
    author: "Jeff",
    img: "https://imgs.search.brave.com/sLjkntqcoU5__Gfnzy7SmLIaX0ca_YXxacZjIx9Td04/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly93d3cu/cG5nYWxsLmNvbS93/cC1jb250ZW50L3Vw/bG9hZHMvMTMvQVdT/LUxvZ28tUE5HLUlt/YWdlcy5wbmc",
  },
  {
    id: 3,
    title: "Block Chain",
    desc: "Crypto and security",
    rating: 4,
    author: "Satoshi Nakamoto",
    img: "https://imgs.search.brave.com/7LBHCR0258G-CYuGpq85LU_SpEXbi5PqA_8ZQgnVXG0/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly93d3cu/c2h1dHRlcnN0b2Nr/LmNvbS9pbWFnZS12/ZWN0b3IvYmxvY2tj/aGFpbi1sb2dvLXRl/bXBsYXRlLXRlY2hu/b2xvZ3ktdmVjdG9y/LTI2MG53LTExMjUw/Njc4NjguanBn",
  },
];

const tutorials = [
  {
    id: 1,
    title: "JavaScript",
    desc: "Node JS",
    rating: 5,
    img: "https://imgs.search.brave.com/K1q3omyLeewCjWrAS9m8TnMvG_pWn8HlbwD3QcwL7tQ/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9jZG4u/dmVjdG9yc3RvY2su/Y29tL2kvcHJldmll/dy0xeC8yNy83NC92/YW5pbGxhLWphdmFz/Y3JpcHQtbGFuZ3Vh/Z2UtdmVjdG9yLTMx/NjAyNzc0LmpwZw",
  },
  {
    id: 2,
    title: "Python",
    desc: "Future of Machine Learning",
    rating: 3,
    img: "https://imgs.search.brave.com/yJ-VkLivnd8zS-yqbQjvcSYKgbktVLwEKZ_2P81ppto/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9mcmVl/c3ZnLm9yZy9pbWcv/Mzg3LnBuZw",
  },
  {
    id: 3,
    title: "C++",
    desc: "Data Structures",
    rating: 4.9,
    img: "https://imgs.search.brave.com/5LV8dpeTp_bJr1Ms7qnzuM1HHoDQwBV-rdWqQFhMHD0/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9zZWVr/dmVjdG9ycy5jb20v/c3RvcmFnZS9pbWFn/ZXMvQysrLTAxLnN2/Zw",
  },
];

export default function App() {
  return (
    <>
      <TopNav />
      <main className="container">
        <Hero />

        <SectionHeading>Featured Articles</SectionHeading>
        <Trending type="article" items={articles} cta="See all articles" />

        <SectionHeading>Featured Tutorials</SectionHeading>
        <Trending type="tutorial" items={tutorials} cta="See all tutorials" />
        <Newsletter />
      </main>
      <SiteFooter />
    </>
  );
}
