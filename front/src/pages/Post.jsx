import axios from "axios";
import { useState, useEffect } from "react";

const Post = () => {
    const [data, setData] = useState({
        PostName: ""
    });

    const [post, setPost] = useState([]);

    const handleChange = (e) => {
        setData({
            ...data,
            [e.target.name]: e.target.value
        });
    };

    const handleFetch = async () => {
        try {
            const response = await axios.get("http://localhost:3000/api/post");
            setPost(response.data);
        } catch (error) {
            console.log(error);
            alert("Failed to fetch posts");
        }
    };

    useEffect(() => {
        handleFetch();
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const response = await axios.post(
                "http://localhost:3000/api/post",
                data
            );

            if (response.status === 201) {
                alert("Post created successfully");

                setData({ PostName: "" });
                handleFetch();
            }
        } catch (error) {
            console.log(error);
            alert("Failed to create post");
        }
    };

    const handleUpdate = async (id, currentName) => {
        const newName = prompt("Enter new post name", currentName);

        if (!newName) return;

        try {
            await axios.put(
                `http://localhost:3000/api/post/${id}`,
                { PostName: newName }
            );

            alert("Post updated successfully");
            handleFetch();
        } catch (error) {
            console.log(error);
            alert("Failed to update post");
        }
    };

    const handleDelete = async (id) => {
        const confirmDelete = window.confirm(
            "Are you sure you want to delete this post?"
        );

        if (!confirmDelete) return;

        try {
            await axios.delete(
                `http://localhost:3000/api/post/${id}`
            );

            alert("Post deleted successfully");
            handleFetch();
        } catch (error) {
            console.log(error);
            alert("Failed to delete post");
        }
    };

    return (
        <div className="min-h-screen bg-gray-100 p-6">
            
            <h1 className="text-2xl font-bold mb-6 text-center">
                Post Management
            </h1>
            <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">

                {/* LEFT SIDE - FORM */}
                <div className="bg-white p-4 rounded shadow">
                    <h2 className="font-bold mb-3">Create Post</h2>

                    <form onSubmit={handleSubmit} className="flex flex-col gap-3">
                        <input
                            type="text"
                            name="PostName"
                            value={data.PostName}
                            onChange={handleChange}
                            placeholder="Enter post name"
                            className="border p-2 rounded text-white" 
                            required
                        />

                        <button className="bg-green-500 text-white p-2 rounded">
                            Add Post
                        </button>
                    </form>
                </div>
                <div className="bg-white p-4 rounded shadow">
                    <h2 className="font-bold mb-3">Posts</h2>

                    <div className="space-y-3">
                        {post.map((item) => (
                            <div
                                key={item.PostID}
                                className="flex justify-between items-center border p-2 rounded"
                            >
                                <span>{item.PostName}</span>

                                <div className="flex gap-2">
                                    <button
                                        onClick={() =>
                                            handleUpdate(
                                                item.PostID,
                                                item.PostName
                                            )
                                        }
                                        className="bg-blue-500 text-white px-2 py-1 rounded"
                                    >
                                        Edit
                                    </button>

                                    <button
                                        onClick={() =>
                                            handleDelete(item.PostID)
                                        }
                                        className="bg-red-500 text-white px-2 py-1 rounded"
                                    >
                                        Delete
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

            </div>
        </div>
    );
};

export default Post;