import { useState, useEffect } from "react";
import { Container, Row, Alert } from "react-bootstrap";
import eventJson from "../data/events.json";
import Event from "./Event.jsx";

const Events = () => {

  const [showWelcome, setShowWelcome] = useState(false);

  // Lifecycle (componentDidMount)
  useEffect(() => {

    // Show message after mount
    setShowWelcome(true);

    // Hide after 3 seconds
    const timer = setTimeout(() => {
      setShowWelcome(false);
    }, 3000);

    return () => clearTimeout(timer);

  }, []);

  return (
    <Container className="mt-3">

      {/* ✅ Welcome message on top */}
      {showWelcome && (
        <Alert variant="success" className="text-center">
          Hey welcome to Esprit Events
        </Alert>
      )}

      <Row className="mt-4">
        {eventJson.map((event, index) => (
          <Event key={index} event={event} />
        ))}
      </Row>

    </Container>
  );
};

export default Events;