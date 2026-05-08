document.addEventListener("DOMContentLoaded", function () {
    const fileInput = document.getElementById("file");
    const preview = document.getElementById("preview");
    const predictBtn = document.getElementById("predict-btn");
    const resultContainer = document.getElementById("result");
    const predictionText = document.getElementById("prediction-text");
    const resultImage = document.getElementById("result-image");
    const spinner = document.getElementById("loading-spinner");

    // File input change handler
    fileInput.addEventListener("change", function (event) {
        const file = event.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = function (e) {
                preview.src = e.target.result;
                preview.style.display = "block";
                
                // Hide previous results when new file is selected
                resultContainer.style.display = "none";
                resultImage.style.display = "none";
            };
            reader.readAsDataURL(file);
        }
    });

    // Predict button click handler
    predictBtn.addEventListener("click", function () {
        if (!fileInput.files.length) {
            alert("Please select an image first!");
            return;
        }

        const formData = new FormData();
        formData.append("file", fileInput.files[0]);

        // Show loading spinner
        spinner.style.display = "block";
        resultContainer.style.display = "none";

        fetch("/predict", {
            method: "POST",
            body: formData
        })
        .then(response => {
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            return response.json();
        })
        .then(data => {
            spinner.style.display = "none";
            
            if (data.status === 'success') {
                predictionText.textContent = `Prediction: ${data.prediction}`;
                resultImage.src = data.img_url;
                resultImage.style.display = "block";
                resultContainer.style.display = "block";
            } else {
                throw new Error(data.message || 'Prediction failed');
            }
        })
        .catch(error => {
            spinner.style.display = "none";
            console.error("Error:", error);
            alert(`Error: ${error.message}`);
        });
    });
});