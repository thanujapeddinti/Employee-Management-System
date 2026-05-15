package com.ems;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.scheduling.annotation.EnableAsync;
import org.springframework.security.core.context.SecurityContextHolder;

@SpringBootApplication
@EnableAsync
public class EmsApplication {
    public static void main(String[] args) {
        SecurityContextHolder.setStrategyName(
            SecurityContextHolder.MODE_INHERITABLETHREADLOCAL);
        SpringApplication.run(EmsApplication.class, args);
        System.out.println("===========================================");
        System.out.println("  EMS started  →  http://localhost:8080");
        System.out.println("  Login: admin@ems.com / admin123");
        System.out.println("===========================================");
    }
}
