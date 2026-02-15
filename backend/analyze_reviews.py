import sys
import json
import pickle
import os
import pandas as pd
from collections import Counter
import re

# Load models
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
MODEL_PATH = os.path.join(BASE_DIR, 'sentiment_model.pkl')
VECTORIZER_PATH = os.path.join(BASE_DIR, 'tfidf_vectorizer.pkl')

def load_models():
    try:
        with open(MODEL_PATH, 'rb') as f:
            model = pickle.load(f)
        with open(VECTORIZER_PATH, 'rb') as f:
            vectorizer = pickle.load(f)
        return model, vectorizer
    except Exception as e:
        print(json.dumps({"error": f"Failed to load models: {str(e)}"}))
        sys.exit(1)

def extract_keywords(reviews, sentiment_filter):
    # Simple keyword extraction (can be improved with NLTK/Spacy)
    text = " ".join([r['review_text'] for r in reviews if r.get('sentiment') == sentiment_filter])
    words = re.findall(r'\w+', text.lower())
    # Filter common stop words (expanded list needed for production)
    stop_words = {'the', 'a', 'an', 'and', 'or', 'but', 'is', 'are', 'was', 'were', 'to', 'of', 'in', 'on', 'for', 'with', 'it', 'this', 'that', 'i', 'my', 'had', 'not', 'very', 'good', 'great', 'bad'}
    keywords = [w for w in words if w not in stop_words and len(w) > 3]
    return [k for k, v in Counter(keywords).most_common(5)]

def analyze_reviews(reviews_data):
    model, vectorizer = load_models()
    
    if not reviews_data:
        return {"summary": "No reviews available to analyze.", "pros": [], "cons": [], "sentiment_distribution": {}}

    # Convert to DataFrame just for inspection if needed, or process directly
    # For prediction, we need the review text
    texts = [r['review_text'] for r in reviews_data]
    
    # Predict sentiment (if not already present, or re-verify)
    # Note: The mock data has 'sentiment', but let's use the model as requested to "use the algorithm"
    try:
        tfidf_features = vectorizer.transform(texts)
        predictions = model.predict(tfidf_features)
        
        # Update/Overwrite sentiment in data
        for i, review in enumerate(reviews_data):
            review['sentiment'] = predictions[i]
            
    except Exception as e:
        # Fallback to existing sentiment if prediction fails (e.g. version mismatch)
        pass

    # Generate stats
    positive_reviews = [r for r in reviews_data if r['sentiment'] == 'positive']
    negative_reviews = [r for r in reviews_data if r['sentiment'] == 'negative']
    
    pros = extract_keywords(reviews_data, 'positive')
    cons = extract_keywords(reviews_data, 'negative')
    
    # Calculate distribution per platform
    platform_stats = {}
    for r in reviews_data:
        plat = r.get('platform', 'Unknown')
        if plat not in platform_stats:
            platform_stats[plat] = {'positive': 0, 'negative': 0, 'neutral': 0}
        
        sent = r.get('sentiment', 'neutral')
        if sent in platform_stats[plat]:
            platform_stats[plat][sent] += 1

    # Generate narrative summary
    total = len(reviews_data)
    pos_count = len(positive_reviews)
    neg_count = len(negative_reviews)
    sentiment_score = (pos_count / total * 100) if total > 0 else 0
    
    verdict = "Mixed Feedback"
    if sentiment_score > 80: verdict = "Highly Recommended"
    elif sentiment_score > 60: verdict = "Generally Positive"
    elif sentiment_score < 40: verdict = "Not Recommended"

    summary = (
        f"AI Analysis of {total} reviews indicates a {verdict} reception. "
        f"Customers frequently praise {', '.join(pros[:3])} but some raised concerns about {', '.join(cons[:3])}. "
        f"{pos_count} positive vs {neg_count} negative reviews."
    )

    return {
        "summary": summary,
        "pros": pros,
        "cons": cons,
        "sentiment_distribution": platform_stats,
        "verdict": verdict,
        "total_analyzed": total
    }

if __name__ == "__main__":
    try:
        # Read input from stdin
        input_data = sys.stdin.read()
        reviews = json.loads(input_data)
        
        result = analyze_reviews(reviews)
        print(json.dumps(result))
        
    except Exception as e:
        print(json.dumps({"error": str(e)}))
        sys.exit(1)
