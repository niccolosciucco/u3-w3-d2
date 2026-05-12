import { Col, Container, Row } from "react-bootstrap";
import MySingleCard from "./MySingleCard";
import { useEffect, useState } from "react";
import type { Article, SpaceShipResponse } from "../interfaces/Article";

const MyCardList = function () {
  const [art, setArt] = useState<Article[]>([]);

  const getArt = function () {
    fetch("https://api.spaceflightnewsapi.net/v4/articles/")
      .then((response) => {
        if (response.ok) {
          return response.json() as Promise<SpaceShipResponse>;
        } else {
          throw new Error("Response Error " + response.status.toString());
        }
      })
      .then((data) => {
        setArt(data.results);
        console.log(data.results);
      })
      .catch((err) => {
        console.log("Server Error " + err);
      });
  };

  useEffect(() => {
    getArt();
  }, []);

  return (
    <Container className="mt-4">
      <Row xs={1} md={2} lg={4} className="g-1">
        {art.map((singleArticle) => (
          <Col key={singleArticle.id}>
            <MySingleCard article={singleArticle} />
          </Col>
        ))}
      </Row>
    </Container>
  );
};

export default MyCardList;
