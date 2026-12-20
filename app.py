from flask import Flask, request, jsonify
from flask_pymongo import PyMongo
from flask_cors import CORS
from bson.objectid import ObjectId

app= Flask(__name__)
CORS(app)

app.config["MONGO_URI"]= "mongodb://localhost:27017/useless_store"
mongo= PyMongo(app)
collection= mongo.db.products
collection.create_index([("name", "text")])

@app.route('/search', methods=['GET'])
def search():
    name= request.args.get('name', '')
    lang= request.args.get('lang', 'gr')
    field_name= "name_en" if lang == "en" else "name"
    field_desc= "description_en" if lang == "en" else "description"
    if name == "":
        results= list(collection.find())
    else:
        results= list(collection.find({
            field_name: { "$regex": name, "$options": "i" }
        }).sort("price",-1))
    final_results= []
    for r in results:
        final_results.append({
            "_id": str(r["_id"]),
            "name": r.get(field_name, ""),
            "description": r.get(field_desc, ""),
            "price": r.get("price", 0),
            "image": r.get("image", ""),
            "likes": r.get("likes", 0)
        })
    return jsonify(final_results)

@app.route('/like', methods=['POST'])
def like():
    data = request.get_json()
    collection.update_one({"_id": ObjectId(data['id'])},{"$inc":{"likes":1}})
    return jsonify({"ok":True})

@app.route('/popular', methods=['GET'])
def popular():
    lang = request.args.get('lang', 'gr')
    field_name= "name_en" if lang == "en" else "name"
    field_desc = "description_en" if lang == "en" else "description"
    results= list(collection.find().sort("likes",-1).limit(5))
    final_results = []
    for r in results:
       final_results.append({
            "_id": str(r["_id"]),
            "name": r.get(field_name, ""),
            "description": r.get(field_desc, ""),
            "price": r.get("price", 0),
            "image": r.get("image", ""),
            "likes": r.get("likes", 0)
        })

    return jsonify(final_results)

app.run(debug=True)
