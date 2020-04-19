FROM postgres:latest

ENV DEBUG false
ENV POSTGRES_USER postgres
ENV POSTGRES_PASSWORD developer
ENV POSTGRES_DB almound_development

COPY ./almounds.sql /docker-entrypoint-initdb.d/

