import React from 'react';
import ReviewItem from './ReviewItem';

const ReviewsList = ({ reviews, onDelete, showActions = true, emptyMessage = "No reviews yet." }) => {
  if (reviews.length === 0) {
    return (
      <div className="text-center text-muted py-5">
        <p>{emptyMessage}</p>
      </div>
    );
  }

  return (
    <div>
      {reviews.map((review) => (
        <ReviewItem
          key={review.id}
          review={review}
          onDelete={onDelete}
          showActions={showActions}
        />
      ))}
    </div>
  );
};

export default ReviewsList;