import "./post.css";
import { Users } from "../../dummyData";
import { useState } from "react";
import { MoreVert } from "@mui/icons-material";

const Post = ({ post }) => {

  const [like, setLike] = useState(post.like);
  const [isLiked, setIsLiked] = useState(false);

  const likeHandler =()=>{
    setLike(isLiked ? like-1 : like+1);
    setIsLiked(!isLiked);
  }
  return (
    <div className="post">
      <div className="postWrapper">

        <div className="postTop">
          <div className="postTopLeft">
          {/* [0]: This accesses the first element of the filtered array. Since filter returns an array,
          using [0] retrieves the first element of that array. */}
            <img
              className="postProfileImg"
              src={Users.filter(u => u.id === post?.userId)[0].profilePicture} alt="" 
            />
            <span className="postUsername">
              {Users.filter(u => u.id === post?.userId)[0].username}
            </span>
            <span className="postDate">{post.date}</span>
          </div>
          <div className="postTopRight">
            <MoreVert />
          </div>
        </div>


        <div className="postCenter">
        {/* Here's a breakdown of how {post?.desc} works:
        which was introduced in ECMAScript 2020 (ES11)
        post is assumed to be an object.
        The ?. (optional chaining) operator is used to safely access the desc property of the post object.
        If post is null or undefined, the expression evaluates to undefined without causing a runtime error.
        If post is a valid object and has a desc property, the value of post.desc is returned.
        This is particularly useful in scenarios where you want to avoid potential errors that 
        could occur if you tried to access a property on an object that might be null or undefined. 
        Without optional chaining, you might need to use conditional checks like post && post.desc to achieve the same result, 
        but optional chaining provides a more concise and readable syntax. */}

          <span className="postText">{post?.desc}</span>
          <img className="postImg" src={post.photo} alt="" />
        </div>
        

        <div className="postBottom">
          <div className="postBottomLeft">
            <img className="likeIcon" src="assets/like.png" 
            onClick={likeHandler} alt="" />
            <img className="likeIcon" src="assets/heart.png" onClick={likeHandler} alt="" />
            <span className="postLikeCounter">{like} people like it</span>
          </div>
          <div className="postBottomRight">
            <span className="postCommentText">{post.comment} comments</span>
          </div>
        </div>

      </div>
    </div>
  );
}

export default Post
