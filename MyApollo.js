"use client"

import React from "react";

import {ApolloClient, ApolloLink, HttpLink, InMemoryCache, gql} from "@apollo/client"
import { ApolloProvider} from "@apollo/client/react"
const fs = new ApolloLink((operation , forward) => {
    const uri = operation.getContext().uri;
    const httpLink = new HttpLink({uri: "https://graphqlzero.almansi.me/api"})

    
    return httpLink.request(operation, forward);
})
const client = new ApolloClient({cache: new InMemoryCache(), link:fs})

export default function MyApollo({children}) {
    
    return <ApolloProvider client={client}>{children}</ApolloProvider>
}