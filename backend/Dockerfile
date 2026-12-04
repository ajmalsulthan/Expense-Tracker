# Use Java 22 with Maven
FROM maven:3.9-eclipse-temurin-22 AS build

# Set working directory
WORKDIR /app

# Copy backend files
COPY . .

# Build Spring Boot application
RUN mvn clean package -DskipTests

# Use Java 22 to run the application
FROM eclipse-temurin:22-jre

WORKDIR /app

# Copy the generated JAR
COPY --from=build /app/target/*.jar app.jar

# Render provides the PORT environment variable
EXPOSE 8080

# Start the application
ENTRYPOINT ["sh", "-c", "java -Dserver.port=${PORT:-8080} -jar app.jar"]