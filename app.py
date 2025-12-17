from flask import Flask, request, jsonify
import subprocess

app = Flask(__name__)

@app.route('/notify', methods=['POST'])
def notify_driver():
    data = request.json
    contact = data.get('contact')

    if not contact:
        return jsonify({"error": "Contact information missing"}), 400

    try:
        # Replace 'ambulance_simulation.py' with the filename of your provided code
        result = subprocess.run(['python', 'ambulance_traffic.py'], capture_output=True, text=True)
        return jsonify({"message": result.stdout.strip() or "Driver notified successfully"})
    except Exception as e:
        return jsonify({"error": str(e)}), 500

if __name__ == '__main__':
    app.run(port=3000)
