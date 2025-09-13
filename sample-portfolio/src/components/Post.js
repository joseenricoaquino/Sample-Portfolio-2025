// import axios from "axios";
// import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { connect } from "react-redux";
import { deletePost } from "../actions/postActions";

const Post = ({ posts, deletePost }) => {

    const {post_id} = useParams();
    const navigate = useNavigate();
    const post = posts.find(p => p.id === parseInt(post_id));

    if(!post) {
        return <p>Post not Found!</p>
    }

    const handleClick = () => {
        deletePost(post.id)
        navigate("/");
    }

    // const { post_id } = useParams();
    // const [post, setPost] = useState(null);
    // const [loading, setLoading] = useState(true);
    // const[error, setError] = useState();

    // useEffect(() => {
    //     axios.get(`https://jsonplaceholder.typicode.com/posts/${post_id}`)
    //     .then(res => {
    //         setPost(res.data)
    //         setLoading(false)  
    //     })
    //     .catch((err) =>{
    //         console.log(err);
    //         setError("Failed to load post");
    //         setLoading(false)
    //     })
    // },[post_id])

    // if (loading) return<p>Loading...</p>
    // if (error) return <p>{error}</p>

    return(
        <div className="container">
            <div className="post">
            <h4 className="center">{post.title}</h4>
            <p>{post.body}</p>
            <div className="center">
                <button className="btn-grey" onClick={handleClick}>
                    Delete Post
                </button>
            </div>
        </div>
        </div>
        
    )
}

const mapStateToProps = (state) => {
    return{
       posts: state.posts
    }
}

const mapDispatchToProps = (dispatch) => {
    return {
        deletePost: (id) => {
            dispatch(deletePost(id))
        }
    }
}
 
export default connect(mapStateToProps, mapDispatchToProps)(Post);