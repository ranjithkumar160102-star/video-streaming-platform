import { useState } from "react";

function UploadVideo() {
const [title, setTitle] = useState("");
const [description, setDescription] = useState("");
const [category, setCategory] = useState("");
const [thumbnail, setThumbnail] = useState("");
const [videoUrl, setVideoUrl] = useState("");

const handleUpload = async () => {
const newVideo = {
id: Date.now().toString(),
title,
description,
category,
thumbnail,
videoUrl,
views: "0",
tags: [],
uploadedBy: "[channel@gmail.com](mailto:channel@gmail.com)"
};

try {
const response = await fetch(
"https://api-mockforge.onrender.com/api/databases/6a11cc44d70b9238a18bc925/resources/video",
{
method: "POST",
headers: {
"Content-Type": "application/json"
},
body: JSON.stringify(newVideo)
}
);

const data = await response.json();

console.log("Uploaded:", data);

alert("Video Uploaded Successfully");

setTitle("");
setDescription("");
setCategory("");
setThumbnail("");
setVideoUrl("");


} catch (error) {
console.log(error);
alert("Upload Failed");
}
};


return ( <div className="min-h-screen bg-[#030712] text-white p-8"> <div className="max-w-2xl mx-auto bg-[#111827] p-6 rounded-2xl">

    <h1 className="text-3xl font-bold mb-6">
      Upload Video
    </h1>

   <input
  type="text"
  placeholder="Video Title"
  className="w-full p-3 rounded-lg bg-red-500 text-white mb-4"
  value={title}
  onChange={(e) => {
    console.log("TITLE INPUT", e.target.value);
    setTitle(e.target.value);
  }}
/>

    <textarea
  placeholder="Description"
  className="w-full p-3 rounded-lg bg-red-500 text-white mb-4"
  value={description}
  onChange={(e) => {
    console.log("DESCRIPTION INPUT", e.target.value);
    setDescription(e.target.value);
  }}
/>

    <input
      type="text"
      placeholder="Category"
      className="w-full p-3 rounded-lg text-black mb-4"
      value={category}
      onChange={(e) => setCategory(e.target.value)}
    />

    <input
      type="text"
      placeholder="Thumbnail URL"
      className="w-full p-3 rounded-lg text-black mb-4"
      value={thumbnail}
      onChange={(e) => setThumbnail(e.target.value)}
    />

    <input
      type="text"
      placeholder="Video URL"
      className="w-full p-3 rounded-lg text-black mb-4"
      value={videoUrl}
      onChange={(e) => setVideoUrl(e.target.value)}
    />

    <button
      onClick={handleUpload}
      className="bg-cyan-500 px-6 py-3 rounded-lg font-semibold"
    >
      Upload Video
    </button>

  </div>
</div>

);
}

export default UploadVideo;
