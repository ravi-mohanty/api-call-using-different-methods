// fetch using xhr

const postListContainer = document.querySelector('.post-list-container');
// when we are using the XHR than we need to create the http request, or xml object



function fetchUsingXHR() {
    const xhr = new XMLHttpRequest();
    xhr.open('GET', 'https://jsonplaceholder.typicode.com/posts')  // WE NEED to fetch this post, this needs the method and the url
    xhr.responseType = 'json';
    xhr.send();                // if we are not sending this method than we will not get this method

    xhr.onload = () => {
        if (xhr.status == 200) {
            displayResults(xhr.response);
        }
        else {
            console.log("There is some error in the response");
        }
    }
}

 function fetchUsingFetchMethod(){
    const fetchRequest = fetch('https://jsonplaceholder.typicode.com/posts', {
        method: "GET",
    });

   fetchRequest
    .then((response) => response.json())
    .then((response) => {
        displayResults(response)
    })
    .catch((e) => { console.log(e) });

}

async function fetchUsingAwait() {
   const response =  await fetch('https://jsonplaceholder.typicode.com/posts');
      const data    =  await response.json();
      displayResults(data);
}







function displayResults(post) {
    postListContainer.innerHTML = post.map((postItem) => {
        return `
        <div class="post-item">
         <h3>${postItem.title}</h3>
         <p>${postItem.body}</p>
        </div>`
    }).join(" ");
}




fetchUsingAwait();
// fetchUsingFetchMethod();

// fetchUsingXHR();



















// Backticks ` are needed when you want to create a string with embedded variables or expressions in JavaScript.

// Inside JSX (such as in React), you usually don't need backticks around dynamic values embedded in JSX tags. Instead, you use JSX's curly braces {} to embed JavaScript expressions directly.

// For example, to dynamically display postItem.title inside an <h3> tag in JSX, you simply write:

// jsx
// <h3>{postItem.title}</h3>