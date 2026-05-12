import { Button, Card } from "react-bootstrap";
import type { Article } from "../interfaces/Article";
import { useNavigate } from "react-router";

interface MySingleCardComponent {
  article: Article;
}

const MySingleCard = (props: MySingleCardComponent) => {
  const navigate = useNavigate();
  return (
    <Card className="h-100 shadow-sm border-secondary bg-dark text-white">
      <Card.Img
        variant="top"
        src={props.article.image_url}
        style={{ height: "200px", objectFit: "cover" }}
      />
      <Card.Body className="d-flex flex-column">
        <Card.Title className="h5 text-truncate">
          {props.article.title}
        </Card.Title>

        <Card.Text className="flex-grow-1 small text-secondary">
          {props.article.summary.substring(0, 100)}...
        </Card.Text>

        <Button
          variant="primary"
          className="mt-auto w-100"
          onClick={() => {
            navigate(`/details/${props.article.id}`);
          }}
        >
          Details
        </Button>
      </Card.Body>
    </Card>
  );
};
export default MySingleCard;
