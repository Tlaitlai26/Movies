 import React, { useState, useEffect } from 'react';
import { Form, Button, Alert, Card } from 'react-bootstrap';
import { updateReview } from '../services/api';

const EditReview = ({ review, onSuccess, onCancel }) => {
  const [rating, setRating] = useState(5);
  const [reviewText, setReviewText] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (review) {
      setRating(review.rating);
      setReviewText(review.reviewText);
    }
  }, [review]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!reviewText.trim()) {
      setError('Please write a review');
      return;
    }

    try {
      setLoading(true);
      await updateReview(review.id, {
        rating,
        reviewText
      });

      if (onSuccess) {
        onSuccess();
      }
    } catch (error) {
      setError('Failed to update review. Please try again.');
      console.error('Error updating review:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="shadow-sm">
      <Card.Body>
        <h4 className="mb-4">Edit Your Review</h4>
        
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

          <div className="d-flex gap-2">
            <Button 
              type="submit" 
              variant="primary" 
              size="lg"
              disabled={loading}
            >
              {loading ? 'Updating...' : 'Update Review'}
            </Button>
            {onCancel && (
              <Button 
                variant="secondary" 
                size="lg"
                onClick={onCancel}
                disabled={loading}
              >
                Cancel
              </Button>
            )}
          </div>
        </Form>
      </Card.Body>
    </Card>
  );
};

export default EditReview;