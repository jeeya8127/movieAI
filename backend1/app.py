import requests # Use: pip install requests
from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

API_KEY = '7005fe3a674e85597e41d9f2a5e99d35'

def get_tmdb_recommendations(movie_id):
    # This endpoint gets AI-based recommendations from TMDB
    url = f"https://api.themoviedb.org/3/movie/{movie_id}/recommendations?api_key={API_KEY}"
    response = requests.get(url)
    
    if response.status_code == 200:
        return response.json().get('results', [])[:8] # Return top 8 results
    return []



@app.route('/api/recommend', methods=['POST'])
def recommend():
    try:
        data = request.json
        history = data.get('user_history', [])
        
        if not history or len(history) == 0:
            return jsonify({"recommendations": []})

        # 1. Grab the ID from the last rated movie
        last_movie = history[-1]
        
        # Check if the key is 'movieId' or 'id' to be safe
        movie_id = last_movie.get('movieId')
        
        if not movie_id:
            print("Error: movieId missing in the history data sent from React")
            return jsonify({"error": "No movieId found"}), 400

        # 2. Call TMDB Recommendations API
        url = f"https://api.themoviedb.org/3/movie/{movie_id}/recommendations?api_key={API_KEY}"
        response = requests.get(url)
        
        if response.status_code != 200:
            print(f"TMDB API Error: {response.status_code}")
            return jsonify({"error": "Failed to fetch from TMDB"}), 500

        recs = response.json().get('results', [])[:8] # Get top 8 results
        return jsonify({"recommendations": recs})

    except Exception as e:
        print(f"Python Server Crash: {e}")
        return jsonify({"error": str(e)}), 500

if __name__ == '__main__':
    app.run(port=5000)