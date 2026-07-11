# Stage 1: Build JAR inside Docker
FROM eclipse-temurin:21-jdk-jammy AS build
WORKDIR /app

# Copy Maven Wrapper configuration files
COPY .mvn/ .mvn/
COPY mvnw pom.xml ./
RUN chmod +x mvnw

# Resolve and download Maven dependencies (cached layer)
RUN ./mvnw dependency:go-offline -B

# Copy source code and build production jar
COPY src/ src/
RUN ./mvnw clean package -DskipTests -B

# Stage 2: Small production runtime image
FROM eclipse-temurin:21-jre-jammy
WORKDIR /app

# Create a secure non-root system group and user
RUN addgroup --system spring && adduser --system spring --ingroup spring
USER spring:spring

# Copy built artifact from Stage 1 with correct ownership
COPY --from=build --chown=spring:spring /app/target/*.jar app.jar

# Expose HTTP port
EXPOSE 8080

# Run Spring Boot container using a shell command wrapper to allow Render's dynamic PORT binding
ENTRYPOINT ["sh", "-c", "java -Dserver.port=${PORT:-8080} -jar app.jar"]
