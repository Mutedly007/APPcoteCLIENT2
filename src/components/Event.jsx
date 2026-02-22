import { useState } from 'react';
import { Button, Card, Col, Alert } from 'react-bootstrap';

const Event = ({ event }) => {

  const [eventData, setEventData] = useState(event);
  const [showAlert, setShowAlert] = useState(false);

  const handleLike = () => {
    setEventData((prevEvent) => ({
      ...prevEvent,
      like: !prevEvent.like
    }));
  };

  const handleTicket = () => {
    if (eventData.nbTickets > 0) {
      setEventData((prevEvent) => ({
        ...prevEvent,
        nbTickets: prevEvent.nbTickets - 1,
        nbParticipants: prevEvent.nbParticipants + 1
      }));

      setShowAlert(true);

      setTimeout(() => {
        setShowAlert(false);
      }, 2000);
    }
  };

  return (
    <Col md={4}>
      <Card>
        <Card.Img
          variant="top"
          src={
            eventData.nbTickets === 0
              ? "/images/sold_out.png"
              : `/images/${eventData.img}`
          }
          style={{ height: 400 }}
        />

        <Card.Body>
          <Card.Title>{eventData.name}</Card.Title>
          <Card.Text>Price: {eventData.price}</Card.Text>
          <Card.Text>Nb. Tickets: {eventData.nbTickets}</Card.Text>
          <Card.Text>Nb. Participants: {eventData.nbParticipants}</Card.Text>

          {showAlert && (
            <Alert variant="info">
              Ticket purchased successfully!
            </Alert>
          )}

          <Button onClick={handleLike} className="me-2">
            {eventData.like ? "Dislike" : "Like"}
          </Button>

          <Button 
            onClick={handleTicket}
            disabled={eventData.nbTickets === 0}
          >
            {eventData.nbTickets === 0 ? "Sold Out" : "Book an event"}
          </Button>

        </Card.Body>
      </Card>
    </Col>
  );
};

export default Event;