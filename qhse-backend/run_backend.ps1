$ErrorActionPreference = "Stop"

$mavenUrl = "https://archive.apache.org/dist/maven/maven-3/3.9.6/binaries/apache-maven-3.9.6-bin.zip"
$mavenZip = "maven.zip"
$mavenDir = "apache-maven-3.9.6"

if (-Not (Test-Path $mavenDir)) {
    Write-Host "Downloading Maven..."
    Invoke-WebRequest -Uri $mavenUrl -OutFile $mavenZip
    Write-Host "Extracting Maven..."
    Expand-Archive -Path $mavenZip -DestinationPath . -Force
    Remove-Item -Path $mavenZip -Force
}

$env:Path += ";$PWD\$mavenDir\bin"

Write-Host "Maven installed successfully at $PWD\$mavenDir\bin"
Write-Host "Starting Spring Boot API..."

mvn spring-boot:run
