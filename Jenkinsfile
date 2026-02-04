pipeline {
    agent { label 'agent' } // runs on your agent node
    environment {
        GITHUB_TOKEN = credentials('github-token') // secure token reference
    }
    stages {

        stage('Checkout') {
            steps {
                checkout([$class: 'GitSCM',
                    branches: [[name: 'main']], // default branch
                    doGenerateSubmoduleConfigurations: false,
                    extensions: [],
                    userRemoteConfigs: [[
                        url: 'https://github.com/<your-username>/jenkins-practical-assessment.git',
                        credentialsId: 'github-token'
                    ]]
                ])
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
                sh 'npm test' // assumes your repo has a test script
            }
        }

        stage('Package') {
            steps {
                echo 'Packaging build artifacts...'
                sh 'tar -czf app.tar.gz dist/' // example: tar gz your build folder
            }
        }

        stage('Archive') {
            steps {
                echo 'Archiving artifacts...'
                archiveArtifacts artifacts: '**/*.tar.gz', allowEmptyArchive: true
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
