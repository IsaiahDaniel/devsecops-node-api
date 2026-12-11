
pipeline {
    agent any

    stages {

        stage('Initialize') {
            steps {
                echo 'Starting DevSecOps CI/CD pipeline'
                echo "Build Number: ${env.BUILD_NUMBER}"
            }
        }

        stage('Checkout') {
            steps {
                echo 'Repository successfully checked out'
                sh 'git rev-parse --short HEAD'
            }
        }

        stage('Build') {
            steps {
                echo 'Preparing Node.js application'
                sh 'ls -la'
                sh 'ls -la src'
            }
        }

        stage('Test') {
            steps {
                echo 'Automated tests will be configured next'
            }
        }
    }

    post {
        success {
            echo 'CI pipeline completed successfully'
        }

        failure {
            echo 'CI pipeline failed'
        }

        always {
            echo 'Pipeline execution finished'
        }
    }
}
