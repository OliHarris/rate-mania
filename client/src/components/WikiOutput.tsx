import { useState } from "react";

interface WikiOutputInterface {
  loadingState: boolean;
  articleImage: string;
  imageLoaded: boolean;
  setImageLoaded: (value: boolean) => void;
  articleTitle: string;
  articleExtract: string;
  articleFullUrl: string;
}

const WikiOutput = ({
  loadingState,
  articleImage,
  imageLoaded,
  setImageLoaded,
  articleTitle,
  articleExtract,
  articleFullUrl
}: WikiOutputInterface) => {
  // an image that fails to load shows "No image" instead of a never-ending loader
  const [imageFailed, setImageFailed] = useState<boolean>(false);

  return (
    !loadingState && (
      <section id="wiki-output" className="row">
        <div className="small-12 large-4 columns">
          {articleImage && !imageFailed && (
            <>
              {!imageLoaded && (
                <div className="loader-frame">
                  <div className="loader-center-horizontal">
                    <div className="loader-center-vertical">
                      <div className="loader"></div>
                    </div>
                  </div>
                </div>
              )}
              <figure>
                <img
                  onLoad={() => setImageLoaded(true)}
                  onError={() => setImageFailed(true)}
                  style={{ display: imageLoaded ? "inline-block" : "none" }}
                  src={articleImage}
                  alt={articleTitle}
                />
              </figure>
            </>
          )}
          {(!articleImage || imageFailed) && (
            <div>
              <span className="h4">No image</span>
              <hr />
            </div>
          )}
        </div>
        <div className="small-12 large-8 columns">
          <article
            dangerouslySetInnerHTML={{ __html: articleExtract }}
          ></article>
          <hr />
          <a
            className="h4"
            href={articleFullUrl}
            target="_blank"
            rel="noreferrer"
          >
            Read more on Wikipedia
          </a>
        </div>
      </section>
    )
  );
};
export default WikiOutput;
