FROM registry.access.redhat.com/ubi9/httpd-24

ARG APP_VERSION=1.0

ENV APP_VERSION=${APP_VERSION}

USER 0
RUN echo "<h1>version ${APP_VERSION}></h1>" > /var/www/html/index.html && chown 1001:0 /var/www/html/index.html

USER 1001


