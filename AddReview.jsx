import React, { useState } from 'react';
import { Form, Button, Alert, Card } from 'react-bootstrap';
import { useAuth } from '../context/AuthContext';
import { createReview } from '../services/api';

const AddReview = ({ movie, onSuccess }) => {
  const { currentUser } = useAuth();
  const [rating, setRating] = useState(5);
  const [reviewText, setReviewText] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!currentUser) {
      setError('Please login to write a review');
      return;
    }

    if (!reviewText.trim()) {
      setError('Please write a review');
      return;
    }

    try {
      setLoading(true);
      await createReview({
        movieId: movie.id.toString(),
        userId: currentUser.uid,
        userName: currentUser.displayName || currentUser.email,
        rating,
        reviewText,
        movieTitle: movie.title,
        moviePoster: movie.poster_path
      });

      // Reset form
      setRating(5);
      setReviewText('');
      
      if (onSuccess) {
        onSuccess();
      }
    } catch (error) {
      setError('Failed to submit review. Please try again.');
      console.error('Error submitting review:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="shadow-sm">
      <Card.Body>
        <h4 className="mb-4">Write Your Review</h4>
        
        {error && <Alert variant="danger">{error}</Alert>}

        <Form onSubmit={handleSubmit}>
          <Form.Group className="mb-4">
            <Form.Label className="fw-bold">Rating</Form.Label>
            <div>
              {[1, 2, 3, 4, 5].map((star) => (
                <span
                  key={star}
                  onClick={() => setRating(star)}
                  style={{ 
                    cursor: 'pointer', 
                    fontSize: '2.5rem',
                    marginRight: '5px'
                  }}
                >
                  {star <= rating ? '⭐' : '☆'}
                </span>
              ))}
            </div>
          </Form.Group>

          <Form.Group className="mb-4">
            <Form.Label className="fw-bold">Your Review</Form.Label>
            <Form.Control
              as="textarea"
              rows={6}
              value={reviewText}
              onChange={(e) => setReviewText(e.target.value)}
              placeholder="Share your thoughts about this movie..."
              required
            />
          </Form.Group>

          <Button 
            type="submit" 
            variant="primary" 
            size="lg"
            disabled={loading}
          >
            {loading ? 'Submitting...' : 'Submit Review'}
          </Button>
        </Form>
      </Card.Body>
    </Card>
  );
};

export default AddReview;