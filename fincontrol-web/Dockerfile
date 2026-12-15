FROM node:20-alpine AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
# Vars do rodape publico - embutidas no bundle do Vite via ARG/ENV.
# Sem valor repassado via build args, o componente usa os defaults no codigo.
ARG VITE_CONTACT_EMAIL
ARG VITE_CNPJ
ARG VITE_LEGAL_NAME
ENV VITE_CONTACT_EMAIL=$VITE_CONTACT_EMAIL \
    VITE_CNPJ=$VITE_CNPJ \
    VITE_LEGAL_NAME=$VITE_LEGAL_NAME
RUN npm run build

FROM nginx:alpine
COPY --from=build /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
