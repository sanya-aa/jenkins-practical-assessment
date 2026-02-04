pipeline {
    agent { label 'agent' }
    stages {
        stage('Checkout') {
            steps {
                // Simple public repo checkout
                git branch: 'main', url: 'https://github.com/sanya-aa/jenkins-practical-assessment.git'
            }
        }

        stage('Build') {
            steps {
                echo 'Installing dependencies and building project...'
                sh 'npm install'
                sh 'npm run build'
            }
        }

        stage('Test') {
            steps {
                echo 'Running tests...'
                sh 'npm test'
            }
        }


        stage('Package') {
            steps {
              echo 'Packaging build artifacts...'
              sh '''
              tar -czf app.tar.gz Jenkinsfile app.js package.json package-lock.json node_modules test
        '''
              }
        }

    

        stage('Archive') {
            steps {
                echo 'Archiving artifacts...'
                archiveArtifacts artifacts: 'app.tar.gz', allowEmptyArchive: false
            }
        }
    }

    post {
        success {
            echo 'Pipeline succeeded!'
        }
        failure {
            echo 'Pipeline failed!'
        }
    }
}
