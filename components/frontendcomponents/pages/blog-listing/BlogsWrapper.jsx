import BlogCol from "../../molecules/BlogCol";

export default function BlogsWrapper() {
  return (
    <main>
      <section>
        <div className="blog_banner">
          <div className="container">
            <div className="heading">
              <h1>Blogs</h1>
              <p>
                Expert insights to help you choose the right parts and keep your
                equipment running.
              </p>
            </div>
          </div>
        </div>
      </section>
      <section>
        <div className="blog_listing_sec sec-pad-all">
          <div className="container">
            <div className="main_wrapper">
              {blogsData.map((item, index) => (
                <BlogCol data={item} key={index} />
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

const blogsData = [
  {
    linkHref: "/blog-details",
    mediaSrc: "/images/others/blog1.jpg",
    title: "How to Choose the Right Parts for Your Heavy Equipment",
    date: "25 August 2026",
  },
  {
    linkHref: "/blog-details",
    mediaSrc: "/images/others/blog2.jpg",
    title: "5 Signs It’s Time to Replace Your Equipment Parts",
    date: "25 August 2026",
  },
  {
    linkHref: "/blog-details",
    mediaSrc: "/images/others/blog3.jpg",
    title: "How the Right Parts Can Reduce Equipment Downtime",
    date: "25 August 2026",
  },
  {
    linkHref: "/blog-details",
    mediaSrc: "/images/others/blog1.jpg",
    title: "How to Choose the Right Parts for Your Heavy Equipment",
    date: "25 August 2026",
  },
  {
    linkHref: "/blog-details",
    mediaSrc: "/images/others/blog2.jpg",
    title: "5 Signs It’s Time to Replace Your Equipment Parts",
    date: "25 August 2026",
  },
  {
    linkHref: "/blog-details",
    mediaSrc: "/images/others/blog3.jpg",
    title: "How the Right Parts Can Reduce Equipment Downtime",
    date: "25 August 2026",
  },
];
