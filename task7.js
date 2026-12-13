function loadNatureData() {

    fetch("https://jsonplaceholder.typicode.com/posts")
        .then(response => response.json())
        .then(data => {

            let output = document.getElementById("output");
            output.innerHTML = "";

            data.slice(0, 6).forEach(post => {
                output.innerHTML += `
                    <div class="card mb-3 shadow">
                        <div class="card-body">
                            <h5 class="card-title text-success">🌱 ${post.title}</h5>
                            <p class="card-text">${post.body}</p>
                        </div>
                    </div>
                `;
            });

        })
        .catch(error => {
            console.log(error);
        });
}