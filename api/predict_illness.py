import json

def handler(request):
    """
    Handles requests for illness prediction.
    Expects a POST request with JSON body containing 'temperature', 'weight', 'feedIntake'.
    """
    if request.method == 'POST':
        try:
            body = json.loads(request.body)
            temperature = body.get('temperature')
            weight = body.get('weight')
            feed_intake = body.get('feedIntake')

            # Basic placeholder logic for demonstration
            # In a real scenario, you'd load and use your ML model here
            temp_num = float(temperature)
            weight_num = float(weight)
            feed_num = float(feed_intake)

            if temp_num > 39.5 or weight_num < 10 or feed_num < 0.5:
                prediction = "High probability of illness. Consider veterinary check-up."
            else:
                prediction = "Low probability of illness. Pig appears healthy."

            return json.dumps({"prediction": prediction}), 200, {'Content-Type': 'application/json'}

        except (json.JSONDecodeError, ValueError, TypeError) as e:
            return json.dumps({"error": f"Invalid input: {e}"}), 400, {'Content-Type': 'application/json'}
    else:
        return json.dumps({"error": "Method not allowed"}), 405, {'Content-Type': 'application/json'}