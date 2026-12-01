# Start from ubuntu 24.04
FROM ubuntu:24.04

# Use /usr/src/app as our workdir. The following instructions will be executed in this location.
WORKDIR /usr/src/app

# Update the packages and install the curl
RUN <<EOF
apt-get update
apt-get install -y curl
EOF

# Copy script.sh from the build context into the workdir (/usr/src/app)
COPY script.sh .

# Add execution permissions
RUN chmod +x script.sh

# When running docker run the command will be ./script.sh
CMD ["./script.sh"]
