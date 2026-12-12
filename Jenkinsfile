
pipeline {
    agent any

    tools {
        nodejs 'NodeJS-24'
    }

    stages {
        stage('Initialize') {
            steps {
                echo 'Starting DevSecOps CI pipeline'

                sh 'node --version'
                sh 'npm --version'
            }
        }

        stage('Checkout') {
            steps {
                echo 'Source code is checked out from GitHub'
                sh 'git rev-parse --short HEAD'
            }
        }

        stage('Install Dependencies') {
            steps {
                echo 'Installing project dependencies'
                sh 'npm ci'
            }
        }

        stage('Dependency Security Scan') {
            steps {
                echo 'Scanning dependencies for known vulnerabilities'
                sh 'npm audit --audit-level=high'
            }
        }


        stage('Test') {
            steps {
                echo 'Running automated tests'
                sh 'npm test'
            }
        }
    }

    post {
        success {
            echo 'CI pipeline completed successfully!'
        }

        failure {
            echo 'CI pipeline failed. Check the logs.'
        }

        always {
            echo 'Pipeline execution finished'
        }
    }
}
