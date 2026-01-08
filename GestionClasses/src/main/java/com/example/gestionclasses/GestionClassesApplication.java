package com.example.gestionclasses;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.cloud.client.discovery.EnableDiscoveryClient;
import org.springframework.cloud.openfeign.EnableFeignClients;
import com.example.gestionclasses.model.Classe;
import com.example.gestionclasses.model.MatiereProf;

@SpringBootApplication
@EnableDiscoveryClient
@EnableFeignClients
public class GestionClassesApplication {

    public static void main(String[] args) {
        SpringApplication.run(GestionClassesApplication.class, args);
    }

}
