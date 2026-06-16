namespace CloudService {
  class CloudServer {
    public cpu: string = "No definido";
    public ram: string = "No definido";
    public storage: string = "No definido";
    public os: string = "No definido";
    public openPorts: number[] = [];

    public mostrarConfiguracion(): void {
      console.log("Servidor en la nube:");
      console.log(`Sistema Operativo: ${this.os}`);
      console.log(`Procesador:        ${this.cpu}`);
      console.log(`Memoria RAM:       ${this.ram}`);
      console.log(`Almacenamiento:    ${this.storage}`);
      console.log(`Puertos Abiertos:  [${this.openPorts.join(", ")}]`);
    }
  }

  export class ServerBuilder {
    private server!: CloudServer;

    constructor() {
      this.reset();
    }

    private reset(): void {
      this.server = new CloudServer();
    }

    public setCPU(cpu: string): ServerBuilder {
      this.server.cpu = cpu;
      return this;
    }

    public setRAM(ram: string): ServerBuilder {
      this.server.ram = ram;
      return this;
    }

    public setStorage(storage: string): ServerBuilder {
      this.server.storage = storage;
      return this;
    }

    public setOS(os: string): ServerBuilder {
      this.server.os = os;
      return this;
    }

    public allowPort(port: number): ServerBuilder {
      if (!this.server.openPorts.includes(port)) {
        this.server.openPorts.push(port);
      }
      return this;
    }

    public build(): CloudServer {
      const servidorTerminado = this.server;
      this.reset();
      return servidorTerminado;
    }
  }

  function main() {
    const builder = new ServerBuilder();

    console.log("Caso 1: Servidor Web Seguro");
    const servidorWeb = builder
      .setOS("Ubuntu Server 24.04 LTS")
      .setCPU("4 Cores AMD")
      .setRAM("16GB RAM")
      .setStorage("500GB SSD")
      .allowPort(80)
      .allowPort(443)
      .build();

    servidorWeb.mostrarConfiguracion();

    console.log("Caso 2: Servidor de Base de Datos Local");
    const servidorDatos = builder
      .setOS("Debian 12")
      .setCPU("8 Cores AMD")
      .setRAM("32GB RAM")
      .setStorage("1TB HDD")
      .allowPort(3306)
      .build();

    servidorDatos.mostrarConfiguracion();
  }

  main();
}
