import React, { useState, useEffect } from "react";
import {
  ShoppingBag,
  ExternalLink,
  ChevronLeft,
  ChevronRight,
  Search,
  Grid,
  List,
  Filter,
} from "lucide-react";
import { ComanyProductService } from "../../../services/ComanyProductService";

const ProductsServicesPage = () => {
  const [allProducts, setAllProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [currentPage, setCurrentPage] = useState(0);
  const [searchQuery, setSearchQuery] = useState("");
  const [viewMode, setViewMode] = useState("grid"); // 'grid' or 'list'
  const [isLoading, setIsLoading] = useState(true);

  const itemsPerPage = 15;

  // Fetch products from the API
  const fetchProducts = async () => {
    setIsLoading(true);
    try {
      const response = await ComanyProductService.companyActiveProjectList();
      setAllProducts(response.products);

      // Demo data - remove this when integrating with actual API
      // const demoProducts = Array.from({ length: 45 }, (_, i) => ({
      //   id: `PROD-${1000 + i}`,
      //   name: `Product ${i + 1}`,
      //   price: `$${(Math.random() * 500 + 50).toFixed(2)}`,
      //   stock: Math.floor(Math.random() * 100),
      //   image: `https://via.placeholder.com/150?text=Product+${i + 1}`,
      //   link: '#',
      //   category: ['Electronics', 'Clothing', 'Home', 'Sports'][Math.floor(Math.random() * 4)],
      //   description: `High-quality product with excellent features and great value.`
      // }));
      // setAllProducts(demoProducts);
      setFilteredProducts(response.products);
    } catch (error) {
      console.error("Error fetching products:", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // Handle search
  useEffect(() => {
    const filtered = allProducts.filter(
      (product) =>
        product.name.toLowerCase().includes(searchQuery.toLowerCase()) // ||
      // product.id.toLowerCase().includes(searchQuery.toLowerCase())
    );
    setFilteredProducts(filtered);
    setCurrentPage(0);
  }, [searchQuery, allProducts]);

  // Pagination calculations
  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
  const startIndex = currentPage * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentProducts = filteredProducts.slice(startIndex, endIndex);

  const openProductLink = (link) => {
    window.open(link, "_blank");
  };

  const handlePageChange = (newPage) => {
    setCurrentPage(newPage);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600 font-medium">Loading products...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          {/* <h1 className="text-4xl font-bold text-gray-900 mb-2 flex items-center">
            <ShoppingBag className="w-10 h-10 mr-3 text-blue-600" />
            Products & Services
          </h1> */}
          <p className="text-gray-600">
            Browse our complete catalog of products and services
          </p>
        </div>

        {/* Search and Filter Bar */}
        <div className="bg-white rounded-xl shadow-sm p-4 mb-6 border border-gray-100">
          <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
            <div className="relative flex-1 w-full">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search products by name or ID..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
              />
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setViewMode("grid")}
                className={`p-2 rounded-lg border transition-colors ${
                  viewMode === "grid"
                    ? "bg-blue-600 text-white border-blue-600"
                    : "bg-white text-gray-600 border-gray-300 hover:bg-gray-50"
                }`}
              >
                <Grid className="w-5 h-5" />
              </button>
              <button
                onClick={() => setViewMode("list")}
                className={`p-2 rounded-lg border transition-colors ${
                  viewMode === "list"
                    ? "bg-blue-600 text-white border-blue-600"
                    : "bg-white text-gray-600 border-gray-300 hover:bg-gray-50"
                }`}
              >
                <List className="w-5 h-5" />
              </button>
            </div>
          </div>
          <div className="mt-3 text-sm text-gray-600">
            Showing {startIndex + 1}-
            {Math.min(endIndex, filteredProducts.length)} of{" "}
            {filteredProducts.length} products
          </div>
        </div>

        {/* Products Grid/List */}
        {currentProducts.length > 0 ? (
          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100 mb-6">
            <div
              className={
                viewMode === "grid"
                  ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
                  : "flex flex-col gap-4"
              }
            >
              {currentProducts.map((product) => (
                <div
                  key={product.id}
                  onClick={() => openProductLink(product.link)}
                  className={`border border-gray-200 rounded-lg hover:border-blue-400 hover:shadow-lg transition-all cursor-pointer group ${
                    viewMode === "grid" ? "p-4" : "p-4 flex items-center gap-4"
                  }`}
                >
                  <img
                    src={product.image}
                    alt={product.name}
                    className={
                      viewMode === "grid"
                        ? "w-full h-48 object-cover rounded-lg mb-4"
                        : "w-24 h-24 object-cover rounded-lg flex-shrink-0"
                    }
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex-1 min-w-0">
                        <h3 className="font-semibold text-gray-900 group-hover:text-blue-600 transition-colors truncate">
                          {product.name}
                        </h3>
                        <p className="text-xs text-gray-500 mt-1">
                          ID: {product.id}
                        </p>
                      </div>
                      <ExternalLink className="w-4 h-4 text-gray-400 group-hover:text-blue-600 flex-shrink-0 ml-2" />
                    </div>
                    {/* {product.description && viewMode === "grid" && (
                      <p className="text-sm text-gray-600 mb-3 line-clamp-2">
                        {product.description}
                      </p>
                    )} */}
                    {/* <div className="flex items-center justify-between">
                      <p className="text-lg font-bold text-blue-600">
                        {"availability: "+product.availability}
                      </p>
                      <p className="text-lg font-bold text-blue-600">
                        {"description: "+product.description}
                      </p>
                      
                    </div> */}
                    <div className="space-y-1">
  {/* Availability: Small, light gray text for subtle info */}
  <p className="text-xs font-medium text-gray-500">
    {"Availability: "}
    <span className="font-semibold text-gray-700">
      {product.availability}
    </span>
  </p>
  
  {/* Description: A small, readable snippet with the word limit */}
  <p className="text-sm text-gray-600">
    {"Description: " +
      product.description
        .split(" ")
        .slice(0, 10)
        .join(" ") +
      (product.description.split(" ").length > 10 ? "..." : "")}
  </p>
</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="bg-white rounded-xl shadow-sm p-12 border border-gray-100 text-center">
            <ShoppingBag className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-700 mb-2">
              No products found
            </h3>
            <p className="text-gray-500">Try adjusting your search criteria</p>
          </div>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="bg-white rounded-xl shadow-sm p-4 border border-gray-100">
            <div className="flex items-center justify-between">
              <button
                onClick={() => handlePageChange(currentPage - 1)}
                disabled={currentPage === 0}
                className="flex items-center gap-2 px-4 py-2 rounded-lg border border-gray-300 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                <ChevronLeft className="w-5 h-5" />
                <span className="hidden sm:inline">Previous</span>
              </button>

              <div className="flex items-center gap-2">
                {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                  let pageNum;
                  if (totalPages <= 5) {
                    pageNum = i;
                  } else if (currentPage < 3) {
                    pageNum = i;
                  } else if (currentPage > totalPages - 4) {
                    pageNum = totalPages - 5 + i;
                  } else {
                    pageNum = currentPage - 2 + i;
                  }

                  return (
                    <button
                      key={pageNum}
                      onClick={() => handlePageChange(pageNum)}
                      className={`w-10 h-10 rounded-lg font-medium transition-colors ${
                        currentPage === pageNum
                          ? "bg-blue-600 text-white"
                          : "bg-white border border-gray-300 text-gray-700 hover:bg-gray-50"
                      }`}
                    >
                      {pageNum + 1}
                    </button>
                  );
                })}
              </div>

              <button
                onClick={() => handlePageChange(currentPage + 1)}
                disabled={currentPage === totalPages - 1}
                className="flex items-center gap-2 px-4 py-2 rounded-lg border border-gray-300 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                <span className="hidden sm:inline">Next</span>
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
            <p className="text-center text-sm text-gray-600 mt-3">
              Page {currentPage + 1} of {totalPages}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductsServicesPage;
