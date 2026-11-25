import Button from "../../atoms/Button";

export default function FindPart() {
  return (
    <section>
      <div className="banner right_part_banner">
        <div className="bg">
          <video
            src="/video/right_part.mp4"
            poster="/video/right_part_poster.jpg"
            autoPlay
            muted
            loop
            playsInline
          ></video>
          <div className="banner-wrapper">
            <div className="container">
              <div className="heading">
                <h2>Find the Right Part. Faster.</h2>
                <div className="desc">
                  <p>
                    Browse official CASE parts books to find OEM part numbers,
                    explore component assemblies, and identify the right
                    replacement parts for your equipment.
                  </p>
                </div>
                <div className="btn_wrap">
                  <Button
                    classname="solid-primary"
                    buttonText="Get a Quote"
                  ></Button>
                  <Button
                    classname="white-border"
                    buttonText="Call : + 91 000 000 0000"
                  ></Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
