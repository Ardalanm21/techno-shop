import React from "react";
import CommentRating from "./CommentRating";
import CommentForm from "./CommentForm";
import Comment from "./Comment";

function Comments({ comments, productId }) {
  return (
    <div className="w-full">
      {/* None-Comment--------------> */}
      <h2 className="text-color_text font-bold text-2xl mt-6 mb-4">
        نقد و بررسی‌ها
      </h2>
      {comments.length > 0 ? (
        comments.map((comment) => comment.isAccept && <Comment {...comment} />)
      ) : (
        <>
          <p className="text-neutral-gray-7">هنوز بررسی‌ای ثبت نشده است.</p>
          <span className="text-xl font-bold text-neutral-gray-8 mt-6 mb-4">
            اولین کسی باشید که دیدگاهی می نویسد 
          </span>
        </>
      )}
      {/* ------------- */}
      <div className="flex flex-col w-full">
        <CommentForm productID={productId} />
      </div>
    </div>
  );
}

export default Comments;
