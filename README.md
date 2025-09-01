### NEW START
docker run -it --rm --name n8n --env-file .env -p 5678:5678 -v n8n_data:/home/node/.n8n -v C:\Users\Matthieu\n8n:/images n8n-custom



Old Start n8n
docker run -it --rm --name n8n -p 5678:5678 -v n8n_data:/home/node/.n8n -v C:\Users\Matthieu\n8n:/images docker.n8n.io/n8nio/n8n