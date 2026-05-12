import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";
import type { Article } from "../interfaces/Article";
import { Container, Row, Col, Image, Button } from "react-bootstrap";

const Details = function () {
  const navigate = useNavigate();
  const params = useParams();
  const [art, setArt] = useState<Article | null>(null);

  const getSingleArt = function () {
    if (params.id) {
      fetch(`https://api.spaceflightnewsapi.net/v4/articles/${params.id}/`)
        .then((response) => {
          if (response.ok) {
            return response.json();
          } else {
            throw new Error("Response Error " + response.status);
          }
        })
        .then((data) => {
          setArt(data);
        })
        .catch((err) => {
          console.log("Server Error " + err);
        });
    }
  };

  useEffect(() => {
    getSingleArt();
  }, [params.id]);

  return (
    <Container className="text-white mt-5">
      {art ? (
        <Row className="justify-content-center">
          <Col md={8}>
            <h1 className="mb-4">{art.title}</h1>
            <Image src={art.image_url} fluid rounded className="mb-4 shadow" />
            <p className="lead text-secondary">
              Published by: <strong>{art.news_site}</strong> on{" "}
              {new Date(art.published_at).toLocaleDateString()}
            </p>
            <hr className="border-white" />
            <p className="fs-5">{art.summary}</p>
            <div className="d-flex justify-content-between">
              <Button href={art.url} target="_blank">
                Read the article
              </Button>
              <Button
                onClick={() => {
                  navigate("/");
                }}
              >
                Go Back
              </Button>
            </div>
          </Col>
        </Row>
      ) : (
        <div className="text-center">Loading...</div>
      )}
    </Container>
  );
};

export default Details;
