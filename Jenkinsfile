
pipeline {
    agent any

    stages {
        stage('Checkout') {
            steps {
                git url: 'https://github.com/teworcapt/backlog-bud.git',
                    branch: 'main'
            }
        }

        stage('Install Dependencies') {
            steps {
                bat 'npm ci'
            }
        }

        stage('Test & Coverage') {
            steps {
                bat 'npm run test:coverage'
            }
        }

        stage('Build React App') {
            steps {
                bat 'npm run build'
            }
        }

        stage('SonarQube Analysis') {
            steps {
                withSonarQubeEnv('SonarQube') {
                    script {
                        def scannerHome = tool 'SonarScanner'
                        bat "\"${scannerHome}\\bin\\sonar-scanner.bat\""
                    }
                }
            }
        }

        stage('Package CI Artifact') {
            steps {
                bat 'tar -czf react-app-%BUILD_NUMBER%.tar.gz -C dist .'
                archiveArtifacts artifacts: 'react-app-*.tar.gz',
                    fingerprint: true
            }
        }
    }
}
