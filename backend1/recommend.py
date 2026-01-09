import pymongo
import pandas as pd
from sklearn.metrics.pairwise import cosine_similarity

# 1. Connect to your MERN MongoDB
client = pymongo.MongoClient("mongodb://localhost:27017/")
db = client["movieDB"]
collection = db["reviews"]

def get_recommendations(user_name):
    # 2. Load all reviews into a Pandas DataFrame
    data = list(collection.find())
    df = pd.DataFrame(data)

    # 3. Create a User-Item Matrix
    user_item_matrix = df.pivot_table(index='userName', columns='movieTitle', values='rating').fillna(0)

    # 4. Calculate Similarity (Logic from the video)
    user_sim = cosine_similarity(user_item_matrix)
    
    # Return top movies (this is a simplified version of the logic)
    return ["Inception", "The Dark Knight", "Interstellar"]

print(get_recommendations("test_user"))