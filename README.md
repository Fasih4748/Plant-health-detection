# Plant Health Detection

A Flask web app that predicts plant leaf health from an uploaded image using a trained TensorFlow/Keras model.

## Features

- Upload a plant leaf image from the browser
- Preview the selected image before prediction
- Predict one of three classes: `Healthy`, `Powdery`, or `Rust`
- Show the uploaded image with the prediction result

## Project Structure

- `app.py` - Flask backend and prediction route
- `templates/index.html` - main UI
- `static/css/styles.css` - styling
- `static/js/script.js` - frontend upload and prediction logic
- `Plant_detection.keras` - trained model file
- `Plant detection.ipynb` - notebook used during experimentation/training

## Setup

1. Create and activate a virtual environment.
2. Install dependencies:

```bash
pip install -r requirements.txt
```

3. Run the app:

```bash
python app.py
```

4. Open `http://127.0.0.1:5000` in your browser.

## Notes

- The app expects the trained model file `Plant_detection.keras` in the project root.
- The local `dataset/` folder is ignored in Git to keep the repository lightweight.
- Generated test uploads inside `static/uploads/` are also ignored.
