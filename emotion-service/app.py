from flask import Flask, request, jsonify
from transformers import pipeline
from flask_cors import CORS

app = Flask(__name__)
CORS(app)
classifier = pipeline('text-classification', model='bhadresh-savani/distilbert-base-uncased-emotion')

@app.route('/detect-emotion', methods=['POST'])
def detect_emotion():
    data = request.get_json()
    text = data.get('text', '')
    if not text:
        return jsonify({'error': 'No text provided'}), 400
    result = classifier(text)
    return jsonify(result[0])

if __name__ == '__main__':
    app.run(port=5001)
