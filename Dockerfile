FROM python:3.12-slim

WORKDIR /app

COPY index.html app.js styles.css ./
COPY assets ./assets/

EXPOSE 8000

CMD sh -c "python3 -m http.server ${PORT:-8000} --bind 0.0.0.0"
