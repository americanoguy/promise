const endpoint = "https://dummyjson.com/posts";


const errorSet = (code) => {
  const statusCode = {
    400: "Wrong request",
    401: "Entrance not allowed",
    403: "Not allowed to do operation",
    404: "Not found",
    405: "Operation not allowed",
    408: "No response from server",
    409: "Data already exists",
    422: "Info has issues",
    429: "Overload, please wait",
    500: "Error in server",
    502: "Server is not available",
    503: "Service is not available",
    504: "Server didn't respond on time",
  };
  throw new Error(statusCode[code]);
};


fetch(endpoint)
  .then((result) => {
    if (result.status === 200 && result.ok) {
      return result.json();
    } else {
      errorSet(result.status);
    }
  })
  .then(({ posts }) => {
    const postcontainer = document.getElementById("postcontainer");
    let result = "";

    posts.forEach(({ title, body, views }) => {
      result += `
        <div class="card">
          <h2 class="card-title">${title}</h2>
          <p class="card-text">${body}</p>
          <div class="reactions">
            <div class="views"><i class="fa-solid fa-eye"></i> Views: ${views}</div>
            <div class="readMore"><a href="#">Read more</a></div>
          </div>
        </div>
      `;
    });

    postcontainer.innerHTML = result;
  })
  .catch((err) => alert(err.message));
