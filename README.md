# Almounds
The Almond Aficionados present Almounds


To get started with the application start by doing: 
```
cd almoundsbackend
chmod u+x entrypoint.sh
docker-compose up --build -d 
```

This will start the back-end portion of the application.

Then you will need the expo application on your mobile device before going to this next step

Then to get the front-end started do:
```
cd almoundsfrontend
```
You may have to go into the docker-compose.yml file and change your REACT_NATIVE_PACKAGER_HOSTNAME to whatver the first result is when you run the command: ``hostname -I`` if you are on windows or linux and run the command: ``ipconfig getifaddr en0`` if you are on Mac. Once that is done run the command:
```
docker-compose up --build
```

Don't include the -d on this command because the terminal will display the QR code you should scan on your iphone or android such that it will load in the expo app. Once the QR code scan loads you will be able to see the application running in the expo application.
